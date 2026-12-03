import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getCheckoutKey() {
  return ['checkout'] as const
}

export function getPostApiCheckoutPubGatewayCallbackOrderGroupMutationKey() {
  return ['api', '/api/checkout/pub/gatewayCallback/{orderGroup}', 'POST'] as const
}

export function getPostApiCheckoutPubGatewayCallbackOrderGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.gatewayCallback>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubGatewayCallbackOrderGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .gatewayCallback(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubGatewayCallbackOrderGroup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.gatewayCallback>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']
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
    const mutationDefaults = getPostApiCheckoutPubGatewayCallbackOrderGroupMutationOptions<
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

export function getApiCheckoutPubOrderFormQueryKey(
  options: Parameters<typeof client.api.checkout.pub.orderForm.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/orderForm', keyArgs] as const
}

export function getApiCheckoutPubOrderFormQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.checkout.pub.orderForm.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCheckoutPubOrderFormQueryKey>
  >({
    queryKey: getApiCheckoutPubOrderFormQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.checkout.pub.orderForm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCheckoutPubOrderForm<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCheckoutPubOrderFormQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.checkout.pub.orderForm.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiCheckoutPubOrderFormQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiCheckoutPubOrderFormOrderFormIdQueryKey(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}', params, keyArgs] as const
}

export function getApiCheckoutPubOrderFormOrderFormIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCheckoutPubOrderFormOrderFormIdQueryKey>
  >({
    queryKey: getApiCheckoutPubOrderFormOrderFormIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCheckoutPubOrderFormOrderFormId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCheckoutPubOrderFormOrderFormIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCheckoutPubOrderFormOrderFormIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesDataMutationKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/clientPreferencesData',
    'POST',
  ] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesDataMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .attachments.clientPreferencesData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesData<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesDataMutationOptions<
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

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileDataMutationKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/clientProfileData',
    'POST',
  ] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileDataMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .attachments.clientProfileData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileData<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileDataMutationOptions<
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

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingDataMutationKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/marketingData',
    'POST',
  ] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['marketingData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['marketingData']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['marketingData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .attachments.marketingData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['marketingData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingDataMutationOptions<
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

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextDataMutationKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/merchantContextData',
    'POST',
  ] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextDataMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .attachments.merchantContextData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextData<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextDataMutationOptions<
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

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentDataMutationKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/paymentData',
    'POST',
  ] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['paymentData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['paymentData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['paymentData']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['paymentData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .attachments.paymentData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['paymentData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
          {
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
    const mutationDefaults =
      getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentDataMutationOptions<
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

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingDataMutationKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/shippingData',
    'POST',
  ] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['shippingData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['shippingData']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['shippingData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .attachments.shippingData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['shippingData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingDataMutationOptions<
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

export function getPostApiCheckoutPubOrderFormOrderFormIdCouponsMutationKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/coupons', 'POST'] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdCouponsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubOrderFormOrderFormIdCouponsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .coupons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdCoupons<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']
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
    const mutationDefaults = getPostApiCheckoutPubOrderFormOrderFormIdCouponsMutationOptions<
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

export function getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdMutationKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/customData/{appId}', 'PUT'] as const
}

export function getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .customData(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: () => Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.checkout.pub.orderForm>['customData']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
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
    const mutationDefaults = getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameMutationKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/customData/{appId}/{appFieldName}',
    'PUT',
  ] as const
}

export function getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .customData(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldName<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: () => Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameMutationKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/customData/{appId}/{appFieldName}',
    'DELETE',
  ] as const
}

export function getDeleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .customData(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldName<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: () => Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults =
      getDeleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCheckoutPubOrderFormOrderFormIdInstallmentsQueryKey(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: Parameters<
    ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/installments', params, keyArgs] as const
}

export function getApiCheckoutPubOrderFormOrderFormIdInstallmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: Parameters<
    ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCheckoutPubOrderFormOrderFormIdInstallmentsQueryKey>
  >({
    queryKey: getApiCheckoutPubOrderFormOrderFormIdInstallmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .installments.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCheckoutPubOrderFormOrderFormIdInstallments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCheckoutPubOrderFormOrderFormIdInstallmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCheckoutPubOrderFormOrderFormIdInstallmentsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCheckoutPubOrderFormOrderFormIdItemsMutationKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/items', 'POST'] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubOrderFormOrderFormIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']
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
    const mutationDefaults = getPostApiCheckoutPubOrderFormOrderFormIdItemsMutationOptions<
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

export function getPostApiCheckoutPubOrderFormOrderFormIdItemsRemoveAllMutationKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/items/removeAll', 'POST'] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdItemsRemoveAllMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubOrderFormOrderFormIdItemsRemoveAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .items.removeAll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdItemsRemoveAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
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
    const mutationDefaults = getPostApiCheckoutPubOrderFormOrderFormIdItemsRemoveAllMutationOptions<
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

export function getPostApiCheckoutPubOrderFormOrderFormIdItemsUpdateMutationKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/items/update', 'POST'] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdItemsUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubOrderFormOrderFormIdItemsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .items.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdItemsUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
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
    const mutationDefaults = getPostApiCheckoutPubOrderFormOrderFormIdItemsUpdateMutationOptions<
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

export function getPutApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPriceMutationKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/items/{itemIndex}/price',
    'PUT',
  ] as const
}

export function getPutApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPriceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>['price']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>['price']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>['price']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>['price']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPriceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .items(params2)
        .price.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPrice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>['price']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: () => Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
          {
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
    const mutationDefaults =
      getPutApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPriceMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCheckoutPubOrderFormOrderFormIdMessagesClearMutationKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/messages/clear', 'POST'] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdMessagesClearMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubOrderFormOrderFormIdMessagesClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .messages.clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdMessagesClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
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
    const mutationDefaults = getPostApiCheckoutPubOrderFormOrderFormIdMessagesClearMutationOptions<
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

export function getPatchApiCheckoutPubOrderFormOrderFormIdProfileMutationKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/profile', 'PATCH'] as const
}

export function getPatchApiCheckoutPubOrderFormOrderFormIdProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']>[0]
      options: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCheckoutPubOrderFormOrderFormIdProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .profile.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiCheckoutPubOrderFormOrderFormIdProfile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']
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
    const mutationDefaults = getPatchApiCheckoutPubOrderFormOrderFormIdProfileMutationOptions<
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

export function getPostApiCheckoutPubOrderFormOrderFormIdTransactionMutationKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/transaction', 'POST'] as const
}

export function getPostApiCheckoutPubOrderFormOrderFormIdTransactionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.checkout.pub.orderForm>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubOrderFormOrderFormIdTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub
        .orderForm(params)
        .transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormOrderFormIdTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']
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
    const mutationDefaults = getPostApiCheckoutPubOrderFormOrderFormIdTransactionMutationOptions<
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

export function getPostApiCheckoutPubOrderFormsSimulationMutationKey() {
  return ['api', '/api/checkout/pub/orderForms/simulation', 'POST'] as const
}

export function getPostApiCheckoutPubOrderFormsSimulationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pub.orderForms.simulation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pub.orderForms.simulation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[0]
      options: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPubOrderFormsSimulationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub.orderForms.simulation.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPubOrderFormsSimulation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pub.orderForms.simulation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.checkout.pub.orderForms.simulation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[0]
            options: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[1]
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
    const mutationDefaults = getPostApiCheckoutPubOrderFormsSimulationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiCheckoutPubOrdersMutationKey() {
  return ['api', '/api/checkout/pub/orders', 'PUT'] as const
}

export function getPutApiCheckoutPubOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.checkout.pub.orders.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pub.orders.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.checkout.pub.orders.put>[0]
      options: Parameters<typeof client.api.checkout.pub.orders.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCheckoutPubOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pub.orders.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCheckoutPubOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.checkout.pub.orders.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.checkout.pub.orders.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.checkout.pub.orders.put>[0]
            options: Parameters<typeof client.api.checkout.pub.orders.put>[1]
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
    const mutationDefaults = getPutApiCheckoutPubOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCheckoutPubPickupPointsQueryKey(
  options: Parameters<(typeof client.api.checkout.pub)['pickup-points']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/pickup-points', keyArgs] as const
}

export function getApiCheckoutPubPickupPointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.checkout.pub)['pickup-points']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCheckoutPubPickupPointsQueryKey>
  >({
    queryKey: getApiCheckoutPubPickupPointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.checkout.pub['pickup-points'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCheckoutPubPickupPoints<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCheckoutPubPickupPointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.checkout.pub)['pickup-points']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiCheckoutPubPickupPointsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiCheckoutPubPostalCodeCountryCodePostalCodeQueryKey(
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

export function getApiCheckoutPubPostalCodeCountryCodePostalCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.checkout.pub)['postal-code']>[0],
  params2: Parameters<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCheckoutPubPostalCodeCountryCodePostalCodeQueryKey>
  >({
    queryKey: getApiCheckoutPubPostalCodeCountryCodePostalCodeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.checkout.pub['postal-code'](params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCheckoutPubPostalCodeCountryCodePostalCode<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.checkout.pub)['postal-code']>[0],
  params2: () => Parameters<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCheckoutPubPostalCodeCountryCodePostalCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCheckoutPubPostalCodeCountryCodePostalCodeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCheckoutPubProfilesQueryKey(
  options: Parameters<typeof client.api.checkout.pub.profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/profiles', keyArgs] as const
}

export function getApiCheckoutPubProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>['error'], null>,
>(options: Parameters<typeof client.api.checkout.pub.profiles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCheckoutPubProfilesQueryKey>
  >({
    queryKey: getApiCheckoutPubProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.checkout.pub.profiles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCheckoutPubProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCheckoutPubProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.checkout.pub.profiles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiCheckoutPubProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiCheckoutPubRegionsRegionIdQueryKey(
  params: Parameters<typeof client.api.checkout.pub.regions>[0],
  options: Parameters<ReturnType<typeof client.api.checkout.pub.regions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/regions/{regionId}', params, keyArgs] as const
}

export function getApiCheckoutPubRegionsRegionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.regions>[0],
  options: Parameters<ReturnType<typeof client.api.checkout.pub.regions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCheckoutPubRegionsRegionIdQueryKey>
  >({
    queryKey: getApiCheckoutPubRegionsRegionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.checkout.pub
        .regions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCheckoutPubRegionsRegionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.checkout.pub.regions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCheckoutPubRegionsRegionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.checkout.pub.regions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCheckoutPubRegionsRegionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCheckoutPvtConfigurationOrderFormQueryKey() {
  return ['api', '/api/checkout/pvt/configuration/orderForm'] as const
}

export function getApiCheckoutPvtConfigurationOrderFormQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCheckoutPvtConfigurationOrderFormQueryKey>
  >({
    queryKey: getApiCheckoutPvtConfigurationOrderFormQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.checkout.pvt.configuration.orderForm.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCheckoutPvtConfigurationOrderForm<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCheckoutPvtConfigurationOrderFormQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCheckoutPvtConfigurationOrderFormQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCheckoutPvtConfigurationOrderFormMutationKey() {
  return ['api', '/api/checkout/pvt/configuration/orderForm', 'POST'] as const
}

export function getPostApiCheckoutPvtConfigurationOrderFormMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.post>[0]
      options: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPvtConfigurationOrderFormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pvt.configuration.orderForm.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPvtConfigurationOrderForm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.post>[0]
            options: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.post>[1]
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
    const mutationDefaults = getPostApiCheckoutPvtConfigurationOrderFormMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCheckoutPvtConfigurationWindowToChangeSellerQueryKey() {
  return ['api', '/api/checkout/pvt/configuration/window-to-change-seller'] as const
}

export function getApiCheckoutPvtConfigurationWindowToChangeSellerQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCheckoutPvtConfigurationWindowToChangeSellerQueryKey>
  >({
    queryKey: getApiCheckoutPvtConfigurationWindowToChangeSellerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.checkout.pvt.configuration[
        'window-to-change-seller'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCheckoutPvtConfigurationWindowToChangeSeller<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCheckoutPvtConfigurationWindowToChangeSellerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCheckoutPvtConfigurationWindowToChangeSellerQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCheckoutPvtConfigurationWindowToChangeSellerMutationKey() {
  return ['api', '/api/checkout/pvt/configuration/window-to-change-seller', 'POST'] as const
}

export function getPostApiCheckoutPvtConfigurationWindowToChangeSellerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
      >[0]
      options: Parameters<
        (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCheckoutPvtConfigurationWindowToChangeSellerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.checkout.pvt.configuration[
        'window-to-change-seller'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCheckoutPvtConfigurationWindowToChangeSeller<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
            >[0]
            options: Parameters<
              (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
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
    const mutationDefaults = getPostApiCheckoutPvtConfigurationWindowToChangeSellerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCheckoutChangeToAnonymousUserOrderFormIdQueryKey(
  params: Parameters<typeof client.checkout.changeToAnonymousUser>[0],
) {
  return ['checkout', '/checkout/changeToAnonymousUser/{orderFormId}', params] as const
}

export function getCheckoutChangeToAnonymousUserOrderFormIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checkout.changeToAnonymousUser>[0],
  options: Parameters<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCheckoutChangeToAnonymousUserOrderFormIdQueryKey>
  >({
    queryKey: getCheckoutChangeToAnonymousUserOrderFormIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.checkout
        .changeToAnonymousUser(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createCheckoutChangeToAnonymousUserOrderFormId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.checkout.changeToAnonymousUser>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCheckoutChangeToAnonymousUserOrderFormIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCheckoutChangeToAnonymousUserOrderFormIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
