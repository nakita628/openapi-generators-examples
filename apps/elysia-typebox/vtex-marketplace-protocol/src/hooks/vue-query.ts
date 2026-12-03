import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPortalVtexcommercestableComBrKey() {
  return ['portal.vtexcommercestable.com.br'] as const
}

export function getFulfillmentEndpointKey() {
  return ['{fulfillmentEndpoint}'] as const
}

export function getMarketplaceServicesEndpointKey() {
  return ['{marketplaceServicesEndpoint}'] as const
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

export function usePostApiCheckoutPubOrderFormsSimulation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pub.orderForms.simulation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCheckoutPubOrderFormsSimulationMutationOptions<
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

export function getPostPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdMutationKey() {
  return [
    'portal.vtexcommercestable.com.br',
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/categories/marketplace/{id}',
    'POST',
  ] as const
}

export function getPostPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['portal.vtexcommercestable.com.br'].api[
        'mkp-category-mapper'
      ].categories
        .marketplace(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
              >['post']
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
  const mutationDefaults =
    getPostPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdMutationOptions<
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

export function getPostPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterMutationKey() {
  return [
    'portal.vtexcommercestable.com.br',
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/connector/register',
    'POST',
  ] as const
}

export function getPostPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
      >[0]
      options: Parameters<
        (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['portal.vtexcommercestable.com.br'].api[
        'mkp-category-mapper'
      ].connector.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegister<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
      >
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
              ReturnType<
                (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
            >[0]
            options: Parameters<
              (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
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
  const mutationDefaults =
    getPostPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterMutationOptions<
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

export function getPostFulfillmentEndpointPvtOrderFormsSimulationMutationKey() {
  return [
    '{fulfillmentEndpoint}',
    '/{fulfillmentEndpoint}/pvt/orderForms/simulation',
    'POST',
  ] as const
}

export function getPostFulfillmentEndpointPvtOrderFormsSimulationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>[0]
      options: Parameters<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFulfillmentEndpointPvtOrderFormsSimulationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).pvt.orderForms.simulation.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostFulfillmentEndpointPvtOrderFormsSimulation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']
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
  const mutationDefaults = getPostFulfillmentEndpointPvtOrderFormsSimulationMutationOptions<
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

export function getPostFulfillmentEndpointPvtOrdersMutationKey() {
  return ['{fulfillmentEndpoint}', '/{fulfillmentEndpoint}/pvt/orders', 'POST'] as const
}

export function getPostFulfillmentEndpointPvtOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['pvt']['orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['pvt']['orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['pvt']['orders']['post']>[0]
      options: Parameters<ReturnType<typeof client>['pvt']['orders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFulfillmentEndpointPvtOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).pvt.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFulfillmentEndpointPvtOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['pvt']['orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['pvt']['orders']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['pvt']['orders']['post']>[0]
            options: Parameters<ReturnType<typeof client>['pvt']['orders']['post']>[1]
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
  const mutationDefaults = getPostFulfillmentEndpointPvtOrdersMutationOptions<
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

export function getPostFulfillmentEndpointPvtOrdersOrderIdCancelMutationKey() {
  return [
    '{fulfillmentEndpoint}',
    '/{fulfillmentEndpoint}/pvt/orders/{orderId}/cancel',
    'POST',
  ] as const
}

export function getPostFulfillmentEndpointPvtOrdersOrderIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFulfillmentEndpointPvtOrdersOrderIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .pvt.orders(toValue(params2))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFulfillmentEndpointPvtOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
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
  const mutationDefaults = getPostFulfillmentEndpointPvtOrdersOrderIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFulfillmentEndpointPvtOrdersSellerOrderIdFulfillMutationKey() {
  return [
    '{fulfillmentEndpoint}',
    '/{fulfillmentEndpoint}/pvt/orders/{sellerOrderId}/fulfill',
    'POST',
  ] as const
}

export function getPostFulfillmentEndpointPvtOrdersSellerOrderIdFulfillMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFulfillmentEndpointPvtOrdersSellerOrderIdFulfillMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .pvt.orders(toValue(params2))
        .fulfill.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFulfillmentEndpointPvtOrdersSellerOrderIdFulfill<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']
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
  const mutationDefaults = getPostFulfillmentEndpointPvtOrdersSellerOrderIdFulfillMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancelMutationKey() {
  return [
    '{marketplaceServicesEndpoint}',
    '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/cancel',
    'POST',
  ] as const
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .pvt.orders(toValue(params2))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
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
  const mutationDefaults =
    getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceMutationKey() {
  return [
    '{marketplaceServicesEndpoint}',
    '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/invoice',
    'POST',
  ] as const
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .pvt.orders(toValue(params2))
        .invoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']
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
  const mutationDefaults =
    getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberMutationKey() {
  return [
    '{marketplaceServicesEndpoint}',
    '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/invoice/{invoiceNumber}',
    'POST',
  ] as const
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .pvt.orders(toValue(params2))
        .invoice(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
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
  const mutationDefaults =
    getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTrackingMutationKey() {
  return [
    '{marketplaceServicesEndpoint}',
    '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/invoice/{invoiceNumber}/tracking',
    'POST',
  ] as const
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTrackingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
        >['tracking']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
          >['tracking']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
        >['tracking']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
        >['tracking']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTrackingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))
        .pvt.orders(toValue(params2))
        .invoice(toValue(params3))
        .tracking.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTracking<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
        >['tracking']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['pvt']['orders']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
                >['tracking']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
              >['tracking']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
              >['tracking']['post']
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
  const mutationDefaults =
    getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTrackingMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
